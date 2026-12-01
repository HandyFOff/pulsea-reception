import { plans } from "@/app/mock";
import useClients from "@/app/store/store";
import { Client } from "@/app/store/types";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

interface Props extends Client {
  active: number | undefined;
  setActive: Dispatch<SetStateAction<number | undefined>>;
}

export default function ClientCard({
  id,
  membership,
  name,
  visits,
  active,
  setActive,
}: Props) {
  const {checkVisit, sellMembership} = useClients((state) => state);
  const plan = plans.find((item) => item.id === membership?.planId);
  const [today, setToday] = useState<Date>();
  const [historyActive, setHistoryActive] = useState(false);
  const [selected, setSelected] = useState('1');

  useEffect(() => {
    function setDate() {
      setToday(new Date());
    }

    setDate();
  }, []);

  function checkToday(data: string) {
    return today && new Date(data) > today ? true : false;
  }

  return (
    <div onClick={() => setActive(id)}>
      <span>{name}</span>
      <div className={active === id ? "flex flex-col ml-3" : "hidden"}>
        {membership ? (
          <>
            <span>Тариф: {plan?.title}</span>
            <span>Дата окончания: {membership?.endDate}</span>
            <span>
              Остаток занятий:{" "}
              {membership?.visitsLeft !== null
                ? membership?.visitsLeft
                : "Безлимит"}
            </span>
            <span>
              Статус:
              {membership.visitsLeft !== 0
                ? checkToday(membership.endDate)
                  ? "Активен"
                  : "Истёк"
                : "Занятия закончились"}
            </span>
            <button
              disabled={checkToday(membership.endDate) && membership.visitsLeft !== 0 ? false : true}
              className={`block p-1 max-w-[200px] ${checkToday(membership.endDate) && membership.visitsLeft !== 0 ? 'bg-gray-300 cursor-pointer' : 'bg-gray-50 cursor-default'}`}
              onClick={() => checkVisit(id)}
            >
              Отметить посещение{" "}
              {checkToday(membership.endDate) && membership.visitsLeft !== 0
                ? ""
                : "(нет активного абонимента)"}
            </button>
          </>
        ) : (
          "Нет абонимента"
        )}
        <div>
          <span onClick={() => setHistoryActive((prev) => !prev)}>
            История посещений
          </span>
          <div className={historyActive ? "flex flex-col ml-3" : "hidden"}>
            {visits
              .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
              .map((item) => (
                <span key={item}>{item}</span>
              ))}
          </div>
        </div>
        {(!membership || membership.visitsLeft === 0 || !checkToday(membership.endDate)) && <div>
          <select name="" id="" value={selected} onChange={(e) => setSelected(e.target.value)}>
            {plans.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <button className={`block p-1 cursor-pointer max-w-[200px]`} onClick={() => sellMembership(id, selected)}>Продать</button>  
        </div>}
      </div>
    </div>
  );
}
