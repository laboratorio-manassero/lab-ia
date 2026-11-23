# Capítulo 5: Caracterización Espectral de Ceros sobre la Línea Crítica

## 5.1 El Subespacio Espectral Nulo y el Espectro Puntual Local
Sea $\Xi = M_{\phi}$ el operador autoadjunto de multiplicación definido en el Capítulo 4 sobre el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$, donde el multiplicador real está dado por $\phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$.

### Definición 5.1 (Familia de Proyectores Espectrales Locales)
Para cada $\gamma_0 \in \mathbb{R}$ y $\epsilon > 0$, definimos el proyector espectral ortogonal $P_{\gamma_0, \epsilon} \in \mathcal{B}(L^2(\mathbb{R}, d\gamma))$ asociado al intervalo $I_{\gamma_0, \epsilon} = (\gamma_0 - \epsilon, \gamma_0 + \epsilon)$ mediante:
$$(P_{\gamma_0, \epsilon} \psi)(\gamma) := \chi_{I_{\gamma_0, \epsilon}}(\gamma) \psi(\gamma), \quad \forall \psi \in L^2(\mathbb{R}, d\gamma),$$
donde $\chi_{I_{\gamma_0, \epsilon}}$ denota la función característica del conjunto Boreliano $I_{\gamma_0, \epsilon}$.

### Teorema 5.1 (Equivalencia Biunívoca entre Ceros Críticos y la Norma del Operador Reducido)
Sea $\gamma_0 \in \mathbb{R}$. La función completada de Riemann satisface $\xi\left(\frac{1}{2} + i\gamma_0\right) = 0$ si y solo si para todo $\epsilon > 0$ la norma del operador restringido satisface la cota espectral:
$$\inf_{\psi \in \operatorname{im}(P_{\gamma_0, \epsilon}), \|\psi\|=1} \|\Xi \psi\|_{L^2} \le \sup_{\gamma \in I_{\gamma_0, \epsilon}} \left| \xi\left(\frac{1}{2} + i\gamma\right) \right|,$$
con límite nulo cuando $\epsilon \to 0^+$.

#### Demostración
Dado que $\xi(s)$ es una función entera de orden 1 que no es idénticamente nula, su restricción a la línea crítica $\phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ es una función continua y analítica en la variable real $\gamma \in \mathbb{R}$.

Supóngase primero que $\xi\left(\frac{1}{2} + i\gamma_0\right) = 0$. Para todo $\epsilon > 0$, el subespacio $V_{\epsilon} = \operatorname{im}(P_{\gamma_0, \epsilon})$ es no trivial. Tomando cualquier elemento normado $\psi \in V_{\epsilon}$ tal que $\|\psi\|_{L^2} = 1$, la norma de su imagen bajo $\Xi$ se calcula explícitamente como:
$$\|\Xi \psi\|_{L^2}^2 = \int_{\gamma_0 - \epsilon}^{\gamma_0 + \epsilon} \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^2 |\psi(\gamma)|^2 d\gamma \le \left( \sup_{\gamma \in I_{\gamma_0, \epsilon}} \left|\xi\left(\frac{1}{2} + i\gamma\right)\right| \right)^2 \int_{\gamma_0 - \epsilon}^{\gamma_0 + \epsilon} |\psi(\gamma)|^2 d\gamma.$$
Como $\|\psi\|_{L^2} = 1$, se obtiene de manera inmediata que $\|\Xi \psi\|_{L^2} \le \sup_{\gamma \in I_{\gamma_0, \epsilon}} |\xi(1/2 + i\gamma)|$. Tomando el límite $\epsilon \to 0^+$, la continuidad de $\xi(s)$ garantiza que $\lim_{\epsilon \to 0^+} \sup_{\gamma \in I_{\gamma_0, \epsilon}} |\xi(1/2 + i\gamma)| = |\xi(1/2 + i\gamma_0)| = 0$.

Recíprocamente, si $\xi\left(\frac{1}{2} + i\gamma_0\right) = c \neq 0$, por continuidad analítica existe $\delta > 0$ tal que $|\xi(1/2 + i\gamma)| \ge \frac{|c|}{2} > 0$ para todo $\gamma \in I_{\gamma_0, \delta}$. En tal caso, para cualquier $\psi \in \operatorname{im}(P_{\gamma_0, \delta})$ normado se verifica $\|\Xi \psi\|_{L^2} \ge \frac{|c|}{2} > 0$, de modo que el infrapromedio espectral no puede converger a cero cuando $\epsilon \to 0^+$. Queda así establecida la caracterización exacta del espectro local. ◼