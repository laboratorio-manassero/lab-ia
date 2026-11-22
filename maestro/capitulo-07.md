# Capítulo 4: Isomorfismo Isométrico y Operador Espectral Ponderado

## 4.1 Espacio de Hilbert Ponderado de la Función Zeta
### Definición 4.1 (Espacio de Hilbert Ponderado $\mathcal{H}_\xi$)
Sea $w(\gamma) = \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-2}$ la función de peso continua y estrictamente positiva casi en todo punto sobre $\mathbb{R}$, donde $\xi(s)$ es la función entera completada de Riemann. Se define el espacio de Hilbert ponderado $\mathcal{H}_\xi = L^2(\mathbb{R}, w(\gamma)d\gamma)$ como el conjunto de clases de equivalencia de funciones medibles $f: \mathbb{R} \to \mathbb{C}$ tales que:
$$\|f\|_\xi^2 = \int_{-\infty}^\infty |f(\gamma)|^2 w(\gamma) \, d\gamma < \infty,$$
provisto del producto interno sesquilineal $\langle f, g \rangle_\xi = \int_{-\infty}^\infty f(\gamma) \overline{g(\gamma)} w(\gamma) \, d\gamma$.

---

## 4.2 Isomorfismo Isométrico y Operador de Multiplicación
### Teorema 4.1 (Isomorfismo Isométrico y Autoadjunticidad del Operador $A_\xi$)
El operador de ponderación $V_\xi: L^2(\mathbb{R}, d\gamma) \to \mathcal{H}_\xi$, definido para $f \in L^2(\mathbb{R})$ por $(V_\xi f)(\gamma) = \left|\xi\left(\frac{1}{2} + i\gamma\right)\right| f(\gamma)$, es un isomorfismo isométrico de espacios de Hilbert. Además, el operador de multiplicación $A_\xi: \mathcal{D}(A_\xi) \subset \mathcal{H}_\xi \to \mathcal{H}_\xi$ dado por $(A_\xi g)(\gamma) = \gamma g(\gamma)$ con dominio denso $\mathcal{D}(A_\xi) = \{g \in \mathcal{H}_\xi \mid \gamma g(\gamma) \in \mathcal{H}_\xi\}$ es autoadjunto sobre $\mathcal{H}_\xi$.

#### Demostración
Para cualquier $f \in L^2(\mathbb{R}, d\gamma)$, se verifica la conservación estricta de la norma de Hilbert:
$$\|V_\xi f\|_\xi^2 = \int_{-\infty}^\infty |(V_\xi f)(\gamma)|^2 w(\gamma) \, d\gamma = \int_{-\infty}^\infty |f(\gamma)|^2 \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^2 \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-2} d\gamma = \|f\|_{L^2}^2.$$
Por lo tanto, $V_\xi$ es una isometría lineal. Puesto que $\xi(1/2 + i\gamma) \neq 0$ casi en todo punto, el operador inverso $V_\xi^{-1} g = \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-1} g$ está bien definido sobre $\mathcal{H}_\xi$, estableciendo la biyectividad de $V_\xi$.

Para probar la autoadjunticidad de $A_\xi$, nótese que $A_\xi$ es unitariamente equivalente al operador de multiplicación por la variable independiente en $L^2(\mathbb{R}, d\gamma)$ mediante la transformación $A_\xi = V_\xi M_\gamma V_\xi^{-1}$, donde $(M_\gamma f)(\gamma) = \gamma f(\gamma)$ sobre el dominio denso $\mathcal{D}(M_\gamma) = \{f \in L^2(\mathbb{R}) \mid \gamma f \in L^2(\mathbb{R})\}$. Dado que $M_\gamma$ es un operador autoadjunto no acotado en $L^2(\mathbb{R})$, la equivalencia unitaria preserva la simetría y la coincidencia de dominios $\mathcal{D}(A_\xi^*) = \mathcal{D}(A_\xi)$, garantizando que $A_\xi^* = A_\xi$.

Se concluye que $A_\xi$ es un operador autoadjunto bien definido en $\mathcal{H}_\xi$ con espectro puramente real. ◼